import { describe, expect, it } from 'vitest'
import { attractions, filterAttractions, getAttractionBySlug } from './attractions'

describe('attractions data', () => {
  it('contains exactly ten unique, valid destinations', () => {
    expect(attractions).toHaveLength(10)
    expect(new Set(attractions.map((item) => item.slug)).size).toBe(10)
    expect(attractions.every((item) => /^[a-z0-9-]+$/.test(item.slug))).toBe(true)
    expect(attractions.filter((item) => item.featured)).toHaveLength(6)
  })

  it('keeps relationships valid and excludes self references', () => {
    const slugs = new Set(attractions.map((item) => item.slug))
    for (const item of attractions) {
      expect(item.relatedSlugs.length).toBeLessThanOrEqual(3)
      expect(item.relatedSlugs).not.toContain(item.slug)
      expect(item.relatedSlugs.every((slug) => slugs.has(slug))).toBe(true)
      expect(item.coverImage.alt).toBeTruthy()
      expect(item.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('supports combined text, region, and type filters', () => {
    expect(filterAttractions({ query: '北京', region: '', type: '' })).toHaveLength(2)
    expect(filterAttractions({ query: '云海', region: '华东', type: '山岳风光' }).map((item) => item.slug)).toEqual(['huangshan'])
    expect(filterAttractions({ query: '不存在', region: '', type: '' })).toHaveLength(0)
  })

  it('finds details by slug', () => {
    expect(getAttractionBySlug('west-lake')?.name).toBe('西湖')
    expect(getAttractionBySlug('missing')).toBeUndefined()
  })
})
