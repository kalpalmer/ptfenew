import React from 'react'


export const RenderListAlpha = ({ data, renderChild }) =>  (
    <ol className="pl-1">
      {data.map((e,i) => typeof e == 'object' ? (
        <li key={i}>
          <p>{e.title}</p>
          <p>{e.text}</p>
          {(e.list) ?
            React.createElement(renderChild[0], {
              data: e.list,
              renderChild: renderChild.slice(1),
            })
          : null}
        </li>
      ) : (
        <li className="leading-8">{e}</li>
      ))}
    </ol>
  )