import { popularTags, qaForumCards } from "@/app/data";
import { QA_Card } from "@/components/qa-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Filter, Plus, Search } from "lucide-react";

export default function Q_APage() {
    return (
        <main className="select-none">

            {/* header */}
            <section id="header" className="max-w-7xl mx-auto py-20 px-10 text-center space-y-8">
                <h1 className="text-3xl md:text-6xl font-bold" >Q&A Forum</h1>
                <h3 className="text-lg md:text-xl text-slate-400" >Get answers from experienced alumni. Ask questions, share knowledge, and learn together.</h3>
                <Button variant={"default"} size={"lg"} > <Plus /> Ask a Question </Button>
            </section>

            {/* filter */}
            <section id="filter-and-searchbar" className="space-y-6 mb-6" >
                <Card className="mx-8">
                    <CardHeader className="relative flex items-center gap-3" >
                        <Search className="absolute left-10 text-slate-400" size={20} />
                        <Input className="pl-12 h-10" type="text" inputMode="text" placeholder="Search Questions..." />
                        <Button size={"lg"} variant={"secondary"} >
                            <Filter />
                            Filter
                        </Button>
                    </CardHeader>

                    <CardContent className="space-y-3" >
                        <h4 className="font-semibold">Popular Tags</h4>
                        <div className="space-x-2">
                            {
                                popularTags.map(tag => <Badge key={tag.title} className="rounded-full bg-amber-300 text-black/80" > {tag.title} </Badge>)
                            }
                        </div>
                    </CardContent>

                </Card>

                <div className="mx-8 space-y-4" >
                    {
                        qaForumCards.map(card => <QA_Card key={card.id} item={card} />)
                    }
                </div>


            </section>


        </main>
    )
}
