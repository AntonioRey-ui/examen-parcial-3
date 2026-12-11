import { useEffect, useState } from 'react'
import { Spinner } from '../../../components/atoms/Spinner'
import { Pagination } from '../../../components/molecules/Pagination'
import { getCategories } from '../services/categories.service'
import type { CategoriesResponse } from '../types'

const pageSize = 10

export function CategoriesSection() {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<CategoriesResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadCategories() {
      try {
        const data = await getCategories(page, pageSize)

        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadCategories()
    return () => {
      ignoreResult = true
    }
  }, [page])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  const totalPages = response?.totalPages ?? 0

  return (
    <section aria-labelledby="categories-heading" className="mt-12 border-t border-stone-200 pt-8">
      <h2 id="categories-heading" className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
        Categorías
      </h2>

      {isLoading && <Spinner label="Cargando categorías…" />}
      {!isLoading && hasError && (
        <p role="alert" className="text-red-700">No se pudieron cargar las categorías.</p>
      )}
      {!isLoading && !hasError && response && (
        response.categories.length > 0
          ? (
            <>
              <ul className="flex flex-row gap-4 overflow-x-auto pb-2">
                {response.categories.map((category) => (
                  <li
                    key={category.id}
                    className="min-w-[220px] flex-1 rounded-xl border border-stone-200 bg-white p-4"
                  >
                    <h3 className="break-words text-lg font-semibold">{category.name}</h3>
                    <p className="mt-1 break-words text-sm text-slate-600">{category.description}</p>
                  </li>
                ))}
              </ul>
              <Pagination
                page={page}
                totalPages={totalPages}
                isLoading={isLoading}
                onPageChange={changePage}
              />
            </>
          )
          : <p role="status">No hay categorías disponibles</p>
      )}
    </section>
  )
}
