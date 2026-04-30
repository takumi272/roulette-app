interface SpinButtonProps {
  onClick: () => void;
  disabled: boolean;
  spinning: boolean;
}

export function SpinButton({ onClick, disabled, spinning }: SpinButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-64 py-4 text-lg font-bold border-2 border-gold text-gold bg-transparent
        hover:bg-gold/10 transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent
        flex items-center justify-center gap-2"
      style={{ fontFamily: '"Noto Serif JP", serif' }}
    >
      {spinning ? (
        <>
          <span className="inline-block w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          処理中...
        </>
      ) : (
        '抽選する'
      )}
    </button>
  );
}
