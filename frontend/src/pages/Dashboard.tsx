import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useQuery } from "@tanstack/react-query"
import api from "../api/axios"

export default function Dashboard() {
    const {isPending, error, data} = useQuery({
        queryKey: ["dashboard", "stories"],
        queryFn: async () => {
            try {
                const response = await api.get("/story/")
                return response.data
            } catch (err) {
                throw new Error(`Failed to fetch story data (${err.message})`)
            }
        }
    })

    return <div className="py-10 px-20">
        <div>
            <header className="flex justify-between mb-2">
                <h2>My Stories</h2>
                <Button
                    variant="ghost"
                    className="bg-yellow-400"
                >
                    + New
                </Button>
            </header>

            <Input className="mb-5" placeholder="Search"/>

            <h4 className="text-gray-500 italic my-10 place-self-center">
                {
                    isPending ?
                    "Loading" :
                    error ?
                    error.message :
                    !data ?
                    "No stories available" :
                    ""
                }
            </h4>

            <ul>
                {
                    data?.data.map((story, ind: Number) => (
                        <li key={String(ind)}>
                            {
                                <Card className="w-full max-w-full">
                                <CardHeader>
                                    <CardTitle>{story.title}</CardTitle>
                                    <CardDescription>story description</CardDescription>
                                    <CardAction>
                                        <Button variant="ghost">Open</Button>
                                    </CardAction>
                                </CardHeader>
                            </Card>
                            }
                        </li>
                    ))
                }
            </ul>

            {/* <div className="flex flex-col gap-2">
                <Card className="w-full max-w-full">
                    <CardHeader>
                        <CardTitle>IntervU</CardTitle>
                        <CardDescription>First-year team project</CardDescription>
                        <CardAction>
                            <Button variant="ghost">Open</Button>
                        </CardAction>
                    </CardHeader>
                </Card>
                <Card className="w-full max-w-full">
                    <CardHeader>
                        <CardTitle>Eventbrite</CardTitle>
                        <CardDescription>Second-year event-booking agile team project</CardDescription>
                        <CardAction>
                            <Button variant="ghost">Open</Button>
                        </CardAction>
                    </CardHeader>
                </Card>
                <Card className="w-full max-w-full">
                    <CardHeader>
                        <CardTitle>GUH 2025 Logistics</CardTitle>
                        <CardDescription>Organised catering logistics for 250-person hackathon</CardDescription>
                        <CardAction>
                            <Button variant="ghost">Open</Button>
                        </CardAction>
                    </CardHeader>
                </Card>
            </div> */}
        </div>
    </div>
}