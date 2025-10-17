import mitt from "mitt";
type Events={
    product_viewed:{id:number;name:string};
};
export const eventBus=mitt<Events>();