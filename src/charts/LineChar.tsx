import React from 'react';
import { View } from 'react-native';
import Svg, { Line, Text, Circle } from 'react-native-svg';
import { linScale } from './scales';

export default function LineChart({ data, width = 360, height = 200, padding = 24 }) {
  if (!data?.length) return null;

  const xs = data.map(d => d.x);
  const ys = data.map(d => d.y);
  const x = linScale([Math.min(...xs), Math.max(...xs)], [padding, width - padding]);
  const y = linScale([0, Math.max(1, ...ys)], [height - padding, padding]);

  const segments = [];
  for (let i = 1; i < data.length; i++) {
    segments.push([x(data[i - 1].x), y(data[i - 1].y), x(data[i].x), y(data[i].y)]);
  }

  return (
    <View>
      <Svg width={width} height={height}>
        <Line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="black" strokeWidth={1} />
        <Line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="black" strokeWidth={1} />

        {segments.map((s, idx) => (
          <Line key={idx} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} stroke="black" strokeWidth={1.5} />
        ))}

        {data.map((d, i) => (
          <React.Fragment key={`${d.x}-${i}`}>
            <Circle cx={x(d.x)} cy={y(d.y)} r={2.6} fill="black" />
            <Text x={x(d.x)} y={height - padding + 12} fontSize="10" textAnchor="middle">{String(d.x).slice(-2)}</Text>
            <Text x={x(d.x)} y={y(d.y) - 6} fontSize="10" textAnchor="middle">{Math.round(d.y)}</Text>
          </React.Fragment>
        ))}
      </Svg>
    </View>
  );
}
