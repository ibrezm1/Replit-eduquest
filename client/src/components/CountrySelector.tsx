import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Globe } from "lucide-react";
import { countries, boards } from "@/lib/mockData";

interface CountrySelectorProps {
  onSelect: (country: string, board: string) => void;
}

export default function CountrySelector({ onSelect }: CountrySelectorProps) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [step, setStep] = useState<"country" | "board">("country");

  const handleCountrySelect = (countryId: string) => {
    setSelectedCountry(countryId);
    setStep("board");
  };

  const handleBoardSelect = (boardId: string) => {
    if (selectedCountry) {
      onSelect(selectedCountry, boardId);
    }
  };

  const handleBack = () => {
    setStep("country");
    setSelectedCountry(null);
  };

  const countryBoards = selectedCountry ? boards[selectedCountry] || [] : [];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
            <Globe className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome-title">
            {step === "country" ? "Where are you learning from?" : "Choose your curriculum"}
          </h1>
          <p className="text-muted-foreground text-lg">
            {step === "country"
              ? "Select your country to see available curricula"
              : "Pick the education board that matches your school"}
          </p>
        </div>

        {step === "country" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {countries.map((country) => (
              <Card
                key={country.id}
                className="cursor-pointer hover-elevate active-elevate-2 transition-transform"
                onClick={() => handleCountrySelect(country.id)}
                data-testid={`card-country-${country.id}`}
              >
                <CardContent className="p-6 flex items-center gap-4">
                  <span className="text-4xl" role="img" aria-label={country.name}>
                    {country.flag}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{country.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {country.boards.length} curriculum{country.boards.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="mb-4"
              data-testid="button-back-country"
            >
              <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
              Back to countries
            </Button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {countryBoards.map((board) => (
                <Card
                  key={board.id}
                  className="cursor-pointer hover-elevate active-elevate-2 transition-transform"
                  onClick={() => handleBoardSelect(board.id)}
                  data-testid={`card-board-${board.id}`}
                >
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-xl mb-2">{board.name}</h3>
                    <p className="text-muted-foreground">{board.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
