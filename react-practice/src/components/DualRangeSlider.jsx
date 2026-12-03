import "./DualRangeSlider.css";

function DualRangeSlider({
  id,
  label,
  min,
  max,
  step,
  lowerValue,
  upperValue,
  onLowerChange,
  onUpperChange,
  unit,
}) {
  const isRangeAvailable = Number.isFinite(min) && Number.isFinite(max) && max > min;
  const lowerBound = Number.isFinite(min) ? min : 0;
  const upperBound = Number.isFinite(max) ? max : lowerBound;
  const requestedLower = lowerValue === "" ? lowerBound : Number(lowerValue);
  const requestedUpper = upperValue === "" ? upperBound : Number(upperValue);
  const selectedLower = Math.max(
    lowerBound,
    Math.min(Number.isFinite(requestedLower) ? requestedLower : lowerBound, upperBound),
  );
  const selectedUpper = Math.max(
    selectedLower,
    Math.min(Number.isFinite(requestedUpper) ? requestedUpper : upperBound, upperBound),
  );
  const range = upperBound - lowerBound;
  const minimumGap = Math.min(Number(step) || 1, range);
  const lowerPercent = range
    ? ((selectedLower - lowerBound) / range) * 100
    : 0;
  const upperPercent = range
    ? ((selectedUpper - lowerBound) / range) * 100
    : 100;
  const formatValue = (value) =>
    `${value.toLocaleString("ru-RU", { maximumFractionDigits: 1 })} ${unit}`;

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">{label}</legend>
      <div className="flex justify-between text-xs text-gray-600">
        <span>{formatValue(selectedLower)}</span>
        <span>{formatValue(selectedUpper)}</span>
      </div>

      <div className="relative h-6">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gray-200" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-emerald-800"
          style={{
            left: `${lowerPercent}%`,
            width: `${upperPercent - lowerPercent}%`,
          }}
        />
        <input
          id={`${id}-min`}
          type="range"
          min={lowerBound}
          max={upperBound}
          step={step}
          value={selectedLower}
          disabled={!isRangeAvailable}
          aria-label={`${label}, минимум`}
          aria-valuetext={formatValue(selectedLower)}
          onChange={(event) => {
            const value = Number(event.target.value);
            const nextValue = Math.min(value, selectedUpper - minimumGap);
            onLowerChange(nextValue <= lowerBound ? "" : String(nextValue));
          }}
          className="dual-range-input z-20"
        />
        <input
          id={`${id}-max`}
          type="range"
          min={lowerBound}
          max={upperBound}
          step={step}
          value={selectedUpper}
          disabled={!isRangeAvailable}
          aria-label={`${label}, максимум`}
          aria-valuetext={formatValue(selectedUpper)}
          onChange={(event) => {
            const value = Number(event.target.value);
            const nextValue = Math.max(value, selectedLower + minimumGap);
            onUpperChange(nextValue >= upperBound ? "" : String(nextValue));
          }}
          className="dual-range-input z-30"
        />
      </div>
    </fieldset>
  );
}

export default DualRangeSlider;
