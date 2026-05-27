interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export default function ToggleSwitch({ isOn, onToggle, disabled = false }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      className={`toggle-switch ${isOn ? 'active' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      aria-label={isOn ? 'Tắt' : 'Bật'}
    />
  );
}
