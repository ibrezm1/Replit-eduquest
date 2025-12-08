import { useState } from "react";
import StarRating from "../StarRating";

export default function StarRatingExample() {
  const [rating, setRating] = useState(3);
  
  return (
    <div className="flex flex-col gap-4 items-start">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Interactive:</p>
        <StarRating rating={rating} onRate={setRating} size="lg" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Read-only:</p>
        <StarRating rating={4} readonly size="md" />
      </div>
    </div>
  );
}
