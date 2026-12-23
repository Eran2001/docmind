/** Splits a sentence into word spans so each word can be moved or coloured on its own. */
export const Words = ({ text }: { text: string }) =>
  text.split(" ").map((word, position) => (
    <span key={`${word}-${position}`} className="w">
      {word}{" "}
    </span>
  ));
