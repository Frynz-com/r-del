import React from 'react';

interface PropertyCardProps {
  image: string;
  name: string;
  location: string;
  price: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  image,
  name,
  location,
  price,
}) => {
  return (
    <div className="group cursor-pointer">
      <div className="overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-ui font-medium text-navy text-[16px]">{name}</h3>
        <p className="font-ui text-sand-tan text-[13px] mt-1">{location}</p>
        <p className="font-ui font-medium text-navy text-[16px] mt-1">{price}</p>
      </div>
    </div>
  );
};

export default PropertyCard;
