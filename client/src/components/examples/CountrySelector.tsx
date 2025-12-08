import CountrySelector from "../CountrySelector";

export default function CountrySelectorExample() {
  return (
    <CountrySelector
      onSelect={(country, board) => {
        console.log("Selected:", country, board);
      }}
    />
  );
}
