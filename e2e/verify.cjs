const expectedTrips = {
  // 10 digits
  "#Jim": " ◆ziib4d/boU",
  "#ひろゆき": " ◆F7aSjnRHGU",
  // 12 digits
  "#パケットモンスター": " ◆EZSPRAHOnqfS",
  "#ドットが入るトリ": " ◆n2HxTwBby.Ar",
  // Raw key
  "##57414b5554454b41": " ◆sWERuZlbhs",
};

module.exports = (format, createTrip) => {
  for (const [text, expected] of Object.entries(expectedTrips)) {
    const actual = createTrip(text);

    if (actual !== expected)
      throw new Error(`${format}: createTrip('${text}') returned '${actual}', not '${expected}'`);
  }

  return `${format}: OK`;
};
