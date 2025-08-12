import { FC } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import Image from "next/image";
import { Clock, Eye, MessageSquare, ThumbsUp } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { QAForumCardItem } from "@/types/q_a-page";

type QA_Card_Props = {
    item: QAForumCardItem
}


export const QA_Card: FC<QA_Card_Props> = ({ item }) => {
    return <Card>
        <CardHeader className="flex justify-between space-x-5 ">
            <div className="flex space-x-3 items-center " >
                <div>
                    <Image src={"globe.svg"} alt="User pic" width={30} height={30} />
                </div>
                <div >
                    <h2 className="text-lg font-semibold" >{item.name}</h2>
                    <h4 className="text-sm text-neutral-400 flex items-center space-x-2 " >
                        <Clock size={15} />
                        <span>{item.time.toLocaleString()}</span>
                    </h4>
                </div>
            </div>
            <div>
                <Badge variant={"outline"} className="text-green-600 bg-green-200 ring-1 ring-green-300 rounded-full" >Answered</Badge>
            </div>
        </CardHeader>

        <CardContent className="space-y-3" >
            <h4 className="font-semibold">{item.question}</h4>
            <div className="space-x-2">
                {
                    item.tags.map(tag => <Badge key={tag} className="rounded-full bg-neutral-100 text-black/80" > {tag} </Badge>)
                }
            </div>
        </CardContent>

        <CardFooter className="flex justify-between space-x-3" >
            <div className="flex space-x-3">
                <p className="flex space-x-2 text-sm items-center text-neutral-400">
                    <MessageSquare size={15} />
                    <span>{item.comments}</span>
                </p>
                <p className="flex space-x-2 text-sm items-center text-neutral-400">
                    <Eye size={15} />
                    <span>{item.views}</span>
                </p>
                <p className="flex space-x-2 text-sm items-center text-neutral-400">
                    <ThumbsUp size={15} />
                    <span>{item.likes}</span>
                </p>
            </div>
            <div>
                <Button variant={"link"} size={"sm"} >View Answer</Button>
            </div>

        </CardFooter>

    </Card>
}