"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import NProgress from "nprogress"
import { type ComponentProps } from "react"

interface NavLinkProps extends ComponentProps<typeof Link> {
  children: React.ReactNode
}

export function NavLink({ href, children, onClick, ...props }: NavLinkProps) {
  const pathname = usePathname()
  const router = useRouter()
  const hrefString = href.toString()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Handle hash links (anchor links)
    if (hrefString.includes("#")) {
      const hash = hrefString.split("#")[1]
      
      // If we're already on the home page, just scroll to the anchor
      if (pathname === "/" && hrefString.startsWith("/#")) {
        e.preventDefault()
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        onClick?.(e)
        return
      }
      
      // If navigating from another page to home page with anchor
      if (hrefString.startsWith("/#")) {
        e.preventDefault()
        NProgress.start()
        router.push("/")
        // Wait for navigation to complete, then scroll to anchor
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        }, 100)
        onClick?.(e)
        return
      }
    } else {
      // Only trigger progress for internal navigation
      if (hrefString.startsWith("/")) {
        NProgress.start()
      }
    }

    // Call original onClick if provided
    onClick?.(e)
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  )
}

