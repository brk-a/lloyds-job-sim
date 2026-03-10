import React, { useEffect, useRef } from 'react';
import { type MortgageResult } from '../types/mortgage';

interface Props {
  result: MortgageResult;
}

const MortgageChart: React.FC<Props> = ({ result }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { principal, totalInterest } = result;
    const total = principal + totalInterest;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Pie chart segments
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;

    let startAngle = 0;

    // Principal slice (blue)
    const principalAngle = (principal / total) * 2 * Math.PI;
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + principalAngle);
    ctx.closePath();
    ctx.fill();

    // Interest slice (orange)
    startAngle += principalAngle;
    const interestAngle = (totalInterest / total) * 2 * Math.PI;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + interestAngle);
    ctx.closePath();
    ctx.fill();

    // Legend
    ctx.fillStyle = '#1F2937';
    ctx.font = '12px Arial';
    ctx.fillText('Principal', 20, 30);
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(10, 18, 12, 12);
    
    ctx.fillStyle = '#1F2937';
    ctx.fillText('Interest', 20, 55);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(10, 43, 12, 12);
  }, [result]);

  return (
    <div className="chart-container">
      <h3>Payment Breakdown</h3>
      <canvas 
        ref={canvasRef} 
        width={300} 
        height={220} 
        aria-label="Pie chart showing principal vs interest breakdown"
      />
    </div>
  );
};

export default MortgageChart;
