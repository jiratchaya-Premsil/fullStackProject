import React from 'react';
import { useState } from 'react';
const RecipyThumbnail = ({ data }) => {


    return (
        <div className="break-inside-avoid rounded-xl overflow-hidden">
      <img src={data.image} alt="" className="w-full rounded-xl" />
      <div className="p-3">
        <p className="font-semibold">{data.name}</p>
      </div>
    </div>
    );
};

export default RecipyThumbnail;