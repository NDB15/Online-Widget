import Foundation
import Capacitor
import WidgetKit
import UIKit

@objc(WidgetBridgePlugin)
public class WidgetBridgePlugin: CAPPlugin {
    private let appGroupId = "group.com.friendwidget.app"

    @objc func save(_ call: CAPPluginCall) {
        let name = call.getString("name") ?? ""
        let status = call.getString("status") ?? ""
        let theme = call.getString("theme") ?? "gradient-ocean-blue"
        let avatarDataUrl = call.getString("avatarDataUrl")

        let defaults = UserDefaults(suiteName: appGroupId)
        defaults?.set(name, forKey: "friend_name")
        defaults?.set(status, forKey: "friend_status")
        defaults?.set(theme, forKey: "widget_theme")

        if let avatarDataUrl = avatarDataUrl, let data = Self.dataFromDataURL(avatarDataUrl) {
            if let url = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: appGroupId)?.appendingPathComponent("avatar.jpg") {
                try? data.write(to: url, options: .atomic)
            }
        }

        defaults?.synchronize()
        if #available(iOS 14.0, *) {
            WidgetCenter.shared.reloadAllTimelines()
        }
        call.resolve()
    }

    private static func dataFromDataURL(_ dataUrl: String) -> Data? {
        guard let commaIndex = dataUrl.firstIndex(of: ",") else { return nil }
        let meta = dataUrl[..<commaIndex]
        let base64 = dataUrl[dataUrl.index(after: commaIndex)...]
        if meta.contains(";base64") {
            return Data(base64Encoded: String(base64))
        }
        return nil
    }
}
