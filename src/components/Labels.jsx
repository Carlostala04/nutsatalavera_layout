import React from 'react'
import "../styles/labels.css"
export default function Label({label_title}) {
  return (
    <div className='label-container'>
        <p className='label-title'>{label_title}</p>
    </div>
  )
}
