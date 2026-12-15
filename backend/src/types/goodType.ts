export type Good = {
    title: string,
    image: {
        filename: string,
        originalName: string
    },
    category: string,
    description: string,
    price: number | null 
}