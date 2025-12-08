import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThumbsUp, Clock, CheckCircle, XCircle, User } from "lucide-react";

type Status = "pending" | "approved" | "rejected";

interface ContentSuggestionCardProps {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  submittedBy: string;
  votes: number;
  status: Status;
  onVote?: (id: string) => void;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  showModeratorActions?: boolean;
}

export default function ContentSuggestionCard({
  id,
  title,
  subject,
  gradeLevel,
  submittedBy,
  votes,
  status,
  onVote,
  onApprove,
  onReject,
  showModeratorActions = false,
}: ContentSuggestionCardProps) {
  const statusConfig = {
    pending: { icon: Clock, color: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200", label: "Pending" },
    approved: { icon: CheckCircle, color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "Approved" },
    rejected: { icon: XCircle, color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", label: "Rejected" },
  };

  const StatusIcon = statusConfig[status].icon;

  return (
    <Card data-testid={`suggestion-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge variant="secondary" className="text-xs">
                {subject}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {gradeLevel}
              </Badge>
              <Badge className={`text-xs ${statusConfig[status].color}`}>
                <StatusIcon className="w-3 h-3 mr-1" />
                {statusConfig[status].label}
              </Badge>
            </div>
            <h3 className="font-medium mb-1">{title}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="w-3 h-3" />
              <span>{submittedBy}</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            {status === "pending" && onVote && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onVote(id)}
                data-testid={`button-vote-${id}`}
              >
                <ThumbsUp className="w-4 h-4 mr-1" />
                {votes}
              </Button>
            )}
            {status !== "pending" && (
              <div className="flex items-center gap-1 text-muted-foreground">
                <ThumbsUp className="w-4 h-4" />
                <span className="font-medium">{votes}</span>
              </div>
            )}
          </div>
        </div>

        {showModeratorActions && status === "pending" && (
          <div className="flex gap-2 mt-4 pt-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => onApprove?.(id)}
              data-testid={`button-approve-${id}`}
            >
              <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
              Approve
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => onReject?.(id)}
              data-testid={`button-reject-${id}`}
            >
              <XCircle className="w-4 h-4 mr-1 text-red-500" />
              Reject
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
