import React from 'react';

export default function Breadcrumbs({ items, navigate }) {
  return (
    <div className="breadcrumbs">
      <button onClick={() => navigate('/')}>Главная</button>
      {items.map((item) => (
        <React.Fragment key={item.title}>
          <span>/</span>
          {item.to ? (
            <button onClick={() => navigate(item.to)}>{item.title}</button>
          ) : (
            <span>{item.title}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
