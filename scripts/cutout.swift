// Lifts the subject out of a photo onto a transparent background (macOS 14 or newer).
//
//   swift scripts/cutout.swift photo.jpg public/images/cutouts/cutout-name.png
//
// Then use the new file in src/content and run "npm run media".
import AppKit
import CoreImage
import Vision

let args = CommandLine.arguments
guard args.count == 3 else {
  print("Usage: swift scripts/cutout.swift <photo> <output.png>")
  exit(1)
}

guard var image = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else {
  print("Could not read \(args[1])")
  exit(1)
}

let longest = max(image.extent.width, image.extent.height)
if longest > 2600 {
  let scale = 2600 / longest
  image = image.transformed(by: CGAffineTransform(scaleX: scale, y: scale))
}
image = image.transformed(by: CGAffineTransform(translationX: -image.extent.origin.x, y: -image.extent.origin.y))

let context = CIContext()
let handler = VNImageRequestHandler(cgImage: context.createCGImage(image, from: image.extent)!, options: [:])
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])

guard let result = request.results?.first else {
  print("No clear subject found in \(args[1])")
  exit(1)
}

let masked = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: true)
try context.writePNGRepresentation(
  of: CIImage(cvPixelBuffer: masked),
  to: URL(fileURLWithPath: args[2]),
  format: .RGBA8,
  colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!
)
print("Saved \(args[2])")
