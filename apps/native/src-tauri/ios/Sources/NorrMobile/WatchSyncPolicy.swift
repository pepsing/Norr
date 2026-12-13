import CryptoKit
import Foundation
import ImageIO
import UniformTypeIdentifiers

enum WatchSyncPolicy {
    static func matches(_ authorization: [String: Any], vin: String, scope: String?) -> Bool {
        guard let account = authorization["account"] as? String, !account.isEmpty,
              vin.utf8.count == 17, authorization["vin"] as? String == vin,
              (authorization["accessToken"] as? String)?.isEmpty == false else { return false }
        let digest = SHA256.hash(data: Data(account.utf8)).map { String(format: "%02x", $0) }.joined()
        return scope == digest
    }

    static func thumbnail(_ url: URL) -> Data? {
        let options: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageAlways: true,
                                        kCGImageSourceThumbnailMaxPixelSize: 300]
        guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
              let image = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary) else { return nil }
        let bytes = NSMutableData()
        guard let output = CGImageDestinationCreateWithData(bytes, UTType.png.identifier as CFString, 1, nil) else { return nil }
        CGImageDestinationAddImage(output, image, nil)
        guard CGImageDestinationFinalize(output), bytes.length <= 40 * 1024 else { return nil }
        return bytes as Data
    }

    static func shouldSend(automatic: Bool, paused: Bool, current: [String: Any], previous: [String: Any]?) -> Bool {
        guard automatic else { return true }
        guard !paused else { return false }
        guard var previous else { return true }
        var current = current
        previous.removeValue(forKey: "version")
        current.removeValue(forKey: "version")
        return !NSDictionary(dictionary: previous).isEqual(to: current)
    }
}
