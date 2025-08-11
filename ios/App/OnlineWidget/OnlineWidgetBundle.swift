//
//  OnlineWidgetBundle.swift
//  OnlineWidget
//
//  Created by Noah Bunn on 8/9/25.
//

import WidgetKit
import SwiftUI

@main
struct OnlineWidgetBundle: WidgetBundle {
    var body: some Widget {
        OnlineWidget()
        OnlineWidgetLiveActivity()
    }
}
