import cn from 'clsx'
import { Fragment } from 'react/jsx-runtime'

export interface Description {
  title?: string
  text: string
  highlight?: boolean
}

interface Props {
  children: React.ReactNode
  descriptions: Description[]
  title: string
  className?: string
}

export function Section({ children, descriptions, title, className }: Props) {
  return (
    <section
      className={cn(
        'o-layout-block relative bg-[#393939] o-p-40 o-gap-y-16 flex flex-col o-rounded-24',
        className
      )}
    >
      <h1 className="heading-1 absolute top-0 -translate-y-1/2 o-left-40 transform-y-[-50%]">
        {title}
      </h1>

      <div className="o-grid o-pt-24 ">
        <div className="col-span-6 flex flex-col o-gap-y-24">
          {descriptions.map((description) => (
            <Fragment key={description.text}>
              {description.title && (
                <h3 className="heading-3 text-contrast">{description.title}</h3>
              )}
              <p className="text-secondary/70 body-md">{description.text}</p>
            </Fragment>
          ))}
        </div>
        <div className="dt:col-span-6">{children}</div>
      </div>
    </section>
  )
}
