import React from 'react'

function TitleAndSubtitle({title, subtitle} : {title: string, subtitle: string}) {
  return (
    <div className="text-center my-12">
        <h1 className="text-4xl  tracking-tight text-gray-900 sm:text-4xl">{title}</h1>
        <div  className="mt-4 text-lg leading-8 text-gray-600">{subtitle}</div>
    </div>
  )
}

export default TitleAndSubtitle