export type MenuItem = {
  name: string;
  description?: string;
  price: string;
};

export type MenuCategory = {
  id: "breakfast" | "lunch" | "drinks";
  title: string;
  welsh: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    welsh: "Brecwast",
    items: [
      {
        name: "Welsh Rarebit Toast",
        description: "Sourdough, leek, wholegrain mustard",
        price: "£8.50",
      },
      {
        name: "Smoked Bacon Bap",
        description: "On a soft white, HP or red sauce",
        price: "£6.00",
      },
      {
        name: "Eggs on Sourdough",
        description: "Poached, fried, or scrambled",
        price: "£7.50",
      },
      {
        name: "Bara Brith French Toast",
        description: "Mascarpone, Welsh honey",
        price: "£9.00",
      },
    ],
  },
  {
    id: "lunch",
    title: "Lunch",
    welsh: "Cinio",
    items: [
      {
        name: "Cawl of the Day",
        description: "With Caws Cenarth & a hunk of bread",
        price: "£9.50",
      },
      {
        name: "Smoked Trout Sandwich",
        description: "Sourdough, capers, cucumber, dill",
        price: "£10.00",
      },
      {
        name: "Garden Bowl",
        description: "Beets, hazelnuts, Trimsaran egg",
        price: "£11.00",
      },
      {
        name: "Cheese & Onion Pasty",
        description: "Caws Cenarth, hot from the oven",
        price: "£4.50",
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    welsh: "Diodydd",
    items: [
      {
        name: "Flat White",
        description: "Swansea Coffee Co. house blend",
        price: "£3.20",
      },
      {
        name: "House Filter",
        description: "Bottomless, single origin",
        price: "£2.80",
      },
      {
        name: "Hot Chocolate",
        description: "Dark, with Halen Môn sea salt",
        price: "£3.80",
      },
      {
        name: "Earl Grey",
        description: "Loose leaf, properly steeped",
        price: "£2.60",
      },
    ],
  },
];
