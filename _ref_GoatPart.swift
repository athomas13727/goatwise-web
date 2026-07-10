import CoreGraphics
import Foundation

struct GoatPartVisualPrompt: Codable, Equatable {
    let targetPart: GoatPart
    let pointerStyle: GoatPartPointerStyle

    init(targetPart: GoatPart, pointerStyle: GoatPartPointerStyle = .arrow) {
        self.targetPart = targetPart
        self.pointerStyle = pointerStyle
    }
}

enum GoatPartPointerStyle: String, Codable, Equatable {
    case arrow
}

enum GoatPart: String, Codable, CaseIterable, Equatable {
    case poll
    case withers
    case chine
    case loin
    case rump
    case heartGirth
    case barrel
    case flank
    case foreUdderAttachment
    case rearUdderAttachment
    case medialSuspensoryLigament
    case pastern
    case hock
    case stifle
    case brisket

    var displayName: String {
        switch self {
        case .poll: "Poll"
        case .withers: "Withers"
        case .chine: "Chine"
        case .loin: "Loin"
        case .rump: "Rump"
        case .heartGirth: "Heart girth"
        case .barrel: "Barrel"
        case .flank: "Flank"
        case .foreUdderAttachment: "Fore udder attachment"
        case .rearUdderAttachment: "Rear udder attachment"
        case .medialSuspensoryLigament: "Medial suspensory ligament"
        case .pastern: "Pastern"
        case .hock: "Hock"
        case .stifle: "Stifle"
        case .brisket: "Brisket"
        }
    }

    var memoryClue: String {
        switch self {
        case .poll: "Poll is the top of the head between the ears."
        case .withers: "Withers are where the neck meets the top of the shoulders."
        case .chine: "Chine runs along the front section of the topline."
        case .loin: "Loin sits between chine and rump on the topline."
        case .rump: "Rump is the rear topline area before the tail head."
        case .heartGirth: "Heart girth wraps just behind the front legs."
        case .barrel: "Barrel is the main body area over the ribs."
        case .flank: "Flank is the tucked area ahead of the rear leg."
        case .foreUdderAttachment: "Fore udder attachment blends the udder into the belly."
        case .rearUdderAttachment: "Rear udder attachment is high at the back of the udder."
        case .medialSuspensoryLigament: "The medial ligament divides and supports the udder halves."
        case .pastern: "Pastern is the short support area just above the hoof."
        case .hock: "Hock is the rear leg joint above the pastern."
        case .stifle: "Stifle is the forward joint high on the rear leg."
        case .brisket: "Brisket is the lower front chest."
        }
    }

    var diagramPoint: CGPoint {
        let coordinates: (CGFloat, CGFloat)
        switch self {
        case .poll:
            coordinates = (0.82, 0.07)
        case .withers:
            coordinates = (0.68, 0.26)
        case .chine:
            coordinates = (0.52, 0.29)
        case .loin:
            coordinates = (0.37, 0.29)
        case .rump:
            coordinates = (0.20, 0.31)
        case .heartGirth:
            coordinates = (0.67, 0.47)
        case .barrel:
            coordinates = (0.45, 0.49)
        case .flank:
            coordinates = (0.28, 0.59)
        case .foreUdderAttachment:
            coordinates = (0.36, 0.63)
        case .rearUdderAttachment:
            coordinates = (0.27, 0.66)
        case .medialSuspensoryLigament:
            coordinates = (0.33, 0.70)
        case .pastern:
            coordinates = (0.68, 0.86)
        case .hock:
            coordinates = (0.18, 0.74)
        case .stifle:
            coordinates = (0.24, 0.56)
        case .brisket:
            coordinates = (0.68, 0.57)
        }

        return CGPoint(x: coordinates.0, y: coordinates.1)
    }
}
