import {z} from "zod";

export const movieSchema = z.object({

  title : z.string()
        .min(10, { error: "At least 10 characters, so people know what it is." })
        .max(80, { error: "Keep the title under 80 characters." }) , 
  ListOfActors : z.string().array()   
                .min(2, { error: "Tell us the name of at least one actor." })
                .max(60, { error: "Keep it under 60 characters." }),

      ReleaseYear : z.number()
                    .int({error : "Whole minutes only."})
                    .min(4 , {error : "Format is YYYY"})
                    .max(4 , {error: "Format is YYYY"}),
})

export type movieSchemaType = z.infer<typeof movieSchema>;

export const acceptSchema = z.object({
      accepted : z.boolean({error : "accepted must be true or false."}),
});
