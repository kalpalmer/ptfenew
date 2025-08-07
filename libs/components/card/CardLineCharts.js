import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import dayjs from 'dayjs';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

const ApexChart = () => {
  const generateRandomCandle = (baseDate) => {
    const open = Math.random() * (6650 - 6600) + 6600;
    const close = Math.random() * (6650 - 6600) + 6600;
    const high = Math.max(open, close) + Math.random() * 10; 
    const low = Math.min(open, close) - Math.random() * 10;

    return {
      x: new Date(baseDate),
      y: [open.toFixed(2), high.toFixed(2), low.toFixed(2), close.toFixed(2)],
    };
  };

  const today = new Date();
  const initialData = Array.from({ length: 10 }, (_, i) =>
    generateRandomCandle(dayjs(today).add(i, 'minute').toDate())
  ); 

  const [series, setSeries] = useState([
    {
      name: 'candle',
      data: initialData,
    },
  ]);

  const [options, setOptions] = useState({
    chart: {
      height: 350,
      type: 'candlestick',
    },
    title: {
      text: 'PT Claster',
      align: 'left',
    },
    tooltip: {
      enabled: true,
    },
    xaxis: {
      type: 'datetime',
      labels: {
        formatter: function (val) {
          return dayjs(val).format('DD MMM HH:mm');
        },
      },
    },
    yaxis: {
      tooltip: {
        enabled: true,
      },
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSeries((prevSeries) => {
        const lastDate = dayjs(prevSeries[0].data.slice(-1)[0].x).toDate();
        const newCandle = generateRandomCandle(dayjs(lastDate).add(1, 'minute').toDate());
        return [
          {
            ...prevSeries[0],
            data: [...prevSeries[0].data.slice(1), newCandle], 
          },
        ];
      });
    }, 5000); 

    return () => clearInterval(interval); 
  }, []);

  return (
    <div id="chart">
      <ReactApexChart options={options} series={series} type="candlestick" height={350} width={900} />
    </div>
  );
};

export default ApexChart;
