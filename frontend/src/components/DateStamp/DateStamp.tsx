import { formatDate, formatWeekday } from "../../utils/formatDate";
import "./DateStamp.scss";

interface DateStampProps {
  iso: string;
  label?: string;
}

function DateStamp({ iso, label = "Posted" }: DateStampProps) {
  return (
    <div className="date-stamp" aria-label={`${label} on ${formatWeekday(iso)}, ${formatDate(iso)}`}>
      <span className="date-stamp__ring" aria-hidden="true" />
      <span className="date-stamp__weekday">{formatWeekday(iso)}</span>
      <span className="date-stamp__date">{formatDate(iso)}</span>
    </div>
  );
}

export default DateStamp;
