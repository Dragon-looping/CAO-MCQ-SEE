import React from 'react';

interface QuestionStemProps {
  text: string;
  className?: string;
}

export const QuestionStem: React.FC<QuestionStemProps> = ({
  text,
  className = '',
}) => {
  const lines = text.split('\n');
  if (lines.length <= 1) {
    return <p className={`leading-relaxed ${className}`}>{text}</p>;
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {lines.map((line, idx) => (
        <p key={idx} className="leading-relaxed">
          {line}
        </p>
      ))}
    </div>
  );
};
