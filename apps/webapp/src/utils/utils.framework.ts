/**
 * createQueryString
 *
 * @param params
 * @returns
 */
export function createQueryString<T extends Record<string, any>>(
  params: T | undefined
): string | null {
  if (params != null) {
    const searchParams = new URLSearchParams()
    for (const key in params) {
      // recommended safety against potential property shadowing.
      if (Object.hasOwn(params, key)) {
        const value = params[key]
        if (Array.isArray(value)) {
          value.forEach((v: string) => {
            searchParams.append(key, v)
          })
        } else if (value !== undefined) {
          searchParams.append(key, value)
        }
      }
    }
    return searchParams.toString()
  }
  return null
}

/**
 * validateSlug
 *
 * Validate a slug to ensure it adheres to formatting rules and prevent invalid parameters or cache poisoning.
 * Returns the decoded slug if valid, otherwise false.
 *
 * @param slug - The encoded URL slug to validate
 * @returns Decoded slug if valid, false otherwise
 */
export function validateSlug(slug: string): string | false {
  // Check if the encoded slug is excessively long
  if (slug.length > 1024) {
    return false // Reject excessively long encoded slugs
  }

  // Decode the URL-encoded slug
  let decodedSlug: string
  try {
    decodedSlug = decodeURIComponent(slug)
  } catch (_error) {
    // If decoding fails, it's not a valid slug
    return false
  }

  // Check if the decoded slug exceeds the maximum length (128 characters)
  if (decodedSlug.length > 128) {
    return false
  }

  // Define a regex for allowed characters: letters, numbers, combining marks, hyphens, underscores
  const validSlugRegex = /^([-\p{L}\p{N}\p{M}_])+$/u

  // Check if the decoded slug matches the allowed characters
  if (!validSlugRegex.test(decodedSlug)) {
    return false
  }

  return decodedSlug // Return the decoded slug if valid
}
