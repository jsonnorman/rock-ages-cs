import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export const RockList = ({ rocks, fetchRocks, canDelete }) => {
    const location = useLocation()

    useEffect(() => {
        fetchRocks()
    }, [location.pathname])

    const deleteRock = async (rockId) => {
        await fetch(`http://localhost:8000/rocks/${rockId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Token ${JSON.parse(localStorage.getItem("rock_token")).token}`
            }
        })

        await fetchRocks()
    }

    const displayRocks = () => {
        if (rocks && rocks.length) {
            return rocks.map(rock => (
                <div
                    key={`key-${rock.id}`}
                    className="border p-5 border-solid hover:bg-fuchsia-500 hover:text-violet-50 rounded-md border-violet-900 mt-5 bg-slate-50"
                >
                    {rock.name} ({rock.type?.label}) weighs {parseFloat(rock.weight).toFixed(2)} kg
                    <br />
                    In the collection of {rock.user?.first_name} {rock.user?.last_name}

                    <br />

                    {canDelete ? (
                        <button
                            onClick={() => deleteRock(rock.id)}
                            className="button rounded-md bg-red-700 text-red-100 p-3 mt-4"
                        >
                            Delete
                        </button>
                    ) : null}
                </div>
            ))
        }

        return <h3>Loading Rocks...</h3>
    }

    return (
        <>
            <h1 className="text-3xl">Rock List</h1>
            {displayRocks()}
        </>
    )
}