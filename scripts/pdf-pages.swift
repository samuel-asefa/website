// Draws every page of a PDF as a PNG and prints its size and links as JSON (macOS).
// Used by scripts/documents.mjs.
//
//   swift scripts/pdf-pages.swift document.pdf output-folder 1800
import AppKit
import PDFKit

let args = CommandLine.arguments
guard args.count == 4, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])), let width = Double(args[3]) else {
  print("Usage: swift scripts/pdf-pages.swift <document.pdf> <output folder> <width>")
  exit(1)
}

/// Some exports lose where a contents page points, so look for the page with that heading instead.
func pageWithHeading(_ title: String?, after index: Int) -> Int? {
  guard let title = title?.trimmingCharacters(in: .whitespacesAndNewlines.union(.controlCharacters)), title.count > 3 else { return nil }
  return (index..<doc.pageCount).first { i in
    (doc.page(at: i)?.string ?? "").components(separatedBy: .newlines).contains { $0.trimmingCharacters(in: .whitespacesAndNewlines.union(.controlCharacters)) == title }
  }
}

func round4(_ v: CGFloat) -> Double { (Double(v) * 10000).rounded() / 10000 }

var pages: [[String: Any]] = []
for i in 0..<doc.pageCount {
  guard let page = doc.page(at: i) else { continue }
  let box = page.bounds(for: .cropBox)
  let scale = width / box.width
  let w = Int(width), h = Int((box.height * scale).rounded())
  let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  ctx.interpolationQuality = .high
  ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
  ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
  ctx.scaleBy(x: scale, y: scale)
  page.draw(with: .cropBox, to: ctx)
  let png = NSBitmapImageRep(cgImage: ctx.makeImage()!).representation(using: .png, properties: [:])!
  try! png.write(to: URL(fileURLWithPath: args[2]).appendingPathComponent("\(i + 1).png"))

  var links: [[String: Any]] = []
  for a in page.annotations where a.type == "Link" {
    // Share of the page from its top left corner: left, top, width, height.
    let r = a.bounds
    var link: [String: Any] = ["box": [round4((r.minX - box.minX) / box.width), round4((box.maxY - r.maxY) / box.height), round4(r.width / box.width), round4(r.height / box.height)]]
    if let url = a.url ?? (a.action as? PDFActionURL)?.url {
      link["href"] = url.absoluteString
    } else if let to = (a.destination ?? (a.action as? PDFActionGoTo)?.destination)?.page {
      link["page"] = doc.index(for: to) + 1
    } else if a.action is PDFActionGoTo, let found = pageWithHeading(page.selection(for: r)?.string, after: i) {
      link["page"] = found + 1
    } else {
      continue
    }
    links.append(link)
  }
  pages.append(["links": links, "ratio": round4(box.width / box.height)])
}
print(String(data: try! JSONSerialization.data(withJSONObject: pages, options: [.sortedKeys, .withoutEscapingSlashes]), encoding: .utf8)!)
