import { useRouter } from "next/router";

export default function EditRecipe() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div>
      <h1>Edit Recipe: {id}</h1>
    </div>
  );
}