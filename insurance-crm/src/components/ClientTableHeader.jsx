import React from 'react';

export function TableHeader(props) {
    return (
        <thead>
            <tr>
                {props.columnNames.map((name) => {
                    return (
                        <th key={name}>{name}</th>
                    )
                })}
            </tr>
        </thead>
    );
}