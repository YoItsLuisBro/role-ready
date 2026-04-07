type SummaryPreviewProps = {
  summary: string;
};

export function SummaryPreview({ summary }: SummaryPreviewProps) {
  return (
    <p>
      {summary || "Your professional summary will appear here as you type."}
    </p>
  );
}
