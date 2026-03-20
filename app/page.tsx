import { getCategories } from "@/lib/services/get-categories";

export default async function Home() {
  const categories = await getCategories();

  return (
    <div>
      {categories.map((categories) => (
        <div key={categories.id}>
          <div>{categories.name}</div>

          <div>
            {categories.foods.map((food) => {
              return (
                <div key={food.id}>
                  <img src={`${food.image}`} alt="Food Image" />

                  <div>
                    <p>{food.foodName}</p>
                    <p>{food.price}</p>
                  </div>

                  <p>{food.ingredients}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
