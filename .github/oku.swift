// Ekran görüntüsündeki yazıları okur: oyunun menüsü gerçekten göründü mü?
import Foundation
import Vision

let istek = VNRecognizeTextRequest()
istek.recognitionLanguages = ["tr-TR", "en-US"]
try VNImageRequestHandler(url: URL(fileURLWithPath: CommandLine.arguments[1])).perform([istek])
for g in istek.results ?? [] {
    if let y = g.topCandidates(1).first { print(y.string, String(format: "x%.2f y%.2f", g.boundingBox.midX, 1 - g.boundingBox.midY)) }
}
