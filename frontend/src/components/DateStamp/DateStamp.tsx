import { formatDate, formatTime, formatWeekday } from "../../utils/formatDate";
import "./DateStamp.scss";

interface DateStampProps {
  iso: string;
  label?: string;
}

function DateStamp({ iso, label = "Posted" }: DateStampProps) {
  return (
    <div
      className="date-stamp-wrap"
      aria-label={`${label} on ${formatWeekday(iso)}, ${formatDate(iso)} at ${formatTime(iso)}`}
    >
      <div className="date-stamp">
        <span className="date-stamp__weekday">{formatWeekday(iso)}</span>
        <span className="date-stamp__date">{formatDate(iso)}</span>
      </div>
      <span className="date-stamp__time">{formatTime(iso)}</span>
    </div>
  );
}

export default DateStamp;
