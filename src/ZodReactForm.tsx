import { useForm } from "react-hook-form";
import {z} from "zod" ;
import { zodResolver } from "@hookform/resolvers/zod";


const labelStyle = "block mx-4 text-xl font-medium text-gray-900 dark:text-black" ;
const inputStyle = "w-[300px] h-[35px] m-3 px-3 bg-gray-50 border border-black-300 text-gray-900" ;



const formSchema = z.object({
    name: z.string().nonempty("NAME IS REQUIRED").min(2, "MINIMUM 2 CHARACTERS NEEDED"),
    age: z.number().min(18, "AGE MUST BE 18+"),
    email: z.email("INVALID EMAIL")
})
type formData = z.infer<typeof formSchema>;



export const ReactForm = () => 
{

    const {register, handleSubmit, reset, formState: { errors },} = useForm<formData>({resolver: zodResolver(formSchema)});

    function onSubmit(data : formData){
        console.log(data);
        reset();
    }

return (
    <>
    <form onSubmit={handleSubmit(onSubmit)} className="flex justify-center items-center">

        <div className="flex flex-col bg-gray-200 m-4 p-4 w-[400px] border border-black">

            <label className={labelStyle} htmlFor="name">Name</label>  <input className={inputStyle} type="text" id="name" {...register("name")} />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
    
            <label className={labelStyle} htmlFor="age">Age</label>  <input className={inputStyle} type="number" id="age" {...register("age", { valueAsNumber: true })} />
            {errors.age && <p className="text-red-500">{errors.age.message}</p>}
    
            <label className={labelStyle} htmlFor="email">Email</label> <input className={inputStyle} type="text" id="email" {...register("email")} />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
    
            <button className=" m-3 bg-gray-500 w-[70px] h-[35px] rounded-md border border-black hover:scale-110 transition-all duration-300 cursor-pointer" type="submit">Submit</button>
        </div>
    </form>
    </>
)
}
