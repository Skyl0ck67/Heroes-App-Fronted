import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "../ui/button"
import { useSearchParams } from "react-router";

interface Props {
  totalpages: number;
  limit?: number;
}

export const CustomPagination = ({totalpages} : Props) => {
  const [serchParams, setSerchParams] = useSearchParams();

  const queryPage = serchParams.get('pages') ?? '1'
  const page = isNaN(+queryPage) ? 1: +queryPage

  const handlePageChange = (page:number) => {
    if (page < 1 || page > totalpages) return;

    serchParams.set('pages',page.toString());

    setSerchParams(serchParams);
  }


  return (
    <>
    <div className="flex items-center justify-center space-x-2">
      <Button variant="outline" size="sm" disabled = {page === 1}
        onClick={() => handlePageChange(page - 1)} 
      >
        <ChevronLeft 
        className="h-4 w-4"
        />
        Anterior
      </Button>

      {Array.from({length: totalpages}).map((_,index)=>(
      <Button variant={page === 1+index ? 'default': 'outline'} size="sm"
        key={index}
        onClick={() => handlePageChange(index+1)}
        >
          {index + 1}
      </Button>
      ))}
      {/* <Button variant="outline" size="sm">
        3
      </Button> */}

      <Button variant="outline" size="sm" disabled = {page === totalpages}
        onClick={() => handlePageChange(page + 1)}
      >
        Siguiente
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
    </>
  )
}
