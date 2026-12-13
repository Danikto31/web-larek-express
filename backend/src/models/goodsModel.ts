import mongoose from "mongoose";
import {type Good} from "../types/goodType";
import goodsSchema from "../schemas/goodsSchema";

export default mongoose.model<Good>("product", goodsSchema);