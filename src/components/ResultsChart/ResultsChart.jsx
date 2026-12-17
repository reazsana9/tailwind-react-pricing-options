import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
    {
        "id": 1,
        "name": "Alice Johnson",
        "physics": 85,
        "chemistry": 78,
        "math": 92
    },
    {
        "id": 2,
        "name": "Bob Smith",
        "physics": 72,
        "chemistry": 81,
        "math": 68
    },
    {
        "id": 3,
        "name": "Charlie Brown",
        "physics": 90,
        "chemistry": 88,
        "math": 95
    },
    {
        "id": 4,
        "name": "Diana Prince",
        "physics": 65,
        "chemistry": 74,
        "math": 79
    },
    {
        "id": 5,
        "name": "Ethan Hunt",
        "physics": 88,
        "chemistry": 91,
        "math": 84
    },
    {
        "id": 6,
        "name": "Fiona Gallagher",
        "physics": 76,
        "chemistry": 69,
        "math": 82
    },
    {
        "id": 7,
        "name": "George Miller",
        "physics": 94,
        "chemistry": 86,
        "math": 91
    },
    {
        "id": 8,
        "name": "Hannah Abbott",
        "physics": 61,
        "chemistry": 72,
        "math": 65
    },
    {
        "id": 9,
        "name": "Ian Wright",
        "physics": 82,
        "chemistry": 79,
        "math": 88
    },
    {
        "id": 10,
        "name": "Julia Roberts",
        "physics": 79,
        "chemistry": 85,
        "math": 77
    }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={resultData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math"></Line>
                <Line dataKey={'chemistry'} stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;