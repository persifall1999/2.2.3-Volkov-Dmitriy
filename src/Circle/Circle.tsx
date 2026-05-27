import './Circle.css';
import clsx from 'clsx';
import { forwardRef } from 'react';

interface Props {
  color: string;
  active?: boolean;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

export const Circle = forwardRef<HTMLDivElement, Props>(
  ({ color, active, onClick, onKeyDown }, ref) => {
    return (
      <div
        className={clsx(
          'circle',
          `circle-${color}`,
          active && `circle-${color}--active`
        )}
        ref={ref}
        onClick={onClick}
        onKeyDown={onKeyDown}
        tabIndex={0}
      />
    );
  }
);
Circle.displayName = 'Circle';
