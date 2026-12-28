export type Position = 'top' | 'bottom' | 'left' | 'right';
export type DecorationType = 'text' | 'image';
export declare const Positions: Record<Position, Position>;
export interface BorderOffsets {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
}
export declare function computeBorderOffsets(thickness: number, noBorderThickness: number, enabledBorders: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
}): BorderOffsets;
export declare const buildTransform: (rotate: number, flip: boolean, width: number, height: number) => string;
/** Width of the frame on a side that is switched off. */
export declare const getNoBorderThickness: (border?: {
    thickness?: number;
    noBorderThickness?: number;
}) => number;
export interface SideShift {
    /** Along the side, in the reading direction of its label */
    along: number;
    /** Towards the opposite side */
    inward: number;
}
/**
 * Labels are placed on the top side and then turned around the middle of the
 * drawing. A side that is off is thinner, so the QR code is no longer in that
 * middle, and a drawing that is not square puts the turned label at the wrong
 * distance. This is the correction for both.
 */
export declare const computeSideShift: (position: Position, width: number, height: number, borders: Record<Position, number>) => SideShift;
interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
}
/**
 * Largest corner radius of the frame that keeps the corners of the inner area
 * inside the frame, or undefined when `radius` already does.
 */
export declare const fitOuterRadius: (outer: Box, inner: Box, radius: number, innerRadius: number) => number | undefined;
export declare const calculatePathDimensions: (size: number, thickness: number, outerBorderPadding: number, offset: number, borderOffsets?: BorderOffsets) => {
    startX: number;
    startY: number;
    pathWidth: number;
};
export declare const getRoundValue: (round: string | number) => number;
export declare const addProcentageToRadius: (radius: string | undefined, defaultRadius?: string | number) => string | number;
export {};
