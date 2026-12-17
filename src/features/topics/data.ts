import 'server-only'
import {db} from "@/lib/db"

export const getTopics = async () => db.orm.public.Topic.all()
