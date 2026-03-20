import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/services/get-categories";
import { Plus } from "lucide-react";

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
                  <Button>
                    <Plus />
                  </Button>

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
