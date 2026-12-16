import { StyleSheet as RNStyleSheet, type TextStyle } from "react-native";

// One shared type scale: every fontSize is snapped to the nearest step so all pages look consistent.
export const FONT_STEPS = [11, 12, 13, 15, 18, 22, 28, 36] as const;

export function snapFontSize(size: number) {
  let best: number = FONT_STEPS[0];
  for (const step of FONT_STEPS) {
    if (Math.abs(step - size) < Math.abs(best - size)) best = step;
  }
  return best;
}

export const StyleSheet = {
  ...RNStyleSheet,
  create<T extends RNStyleSheet.NamedStyles<T> | RNStyleSheet.NamedStyles<any>>(
    styles: T & RNStyleSheet.NamedStyles<any>,
  ): T {
    const snapped = Object.fromEntries(
      Object.entries(styles).map(([key, style]) => {
        const font = (style as TextStyle).fontSize;
        return [
          key,
          font ? { ...(style as object), fontSize: snapFontSize(font) } : style,
        ];
      }),
    );
    return RNStyleSheet.create(snapped) as unknown as T;
  },
};
