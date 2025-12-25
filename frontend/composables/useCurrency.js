export const useCurrency = () => {
    const format = (priceInUsd) => {

        if (!priceInUsd) return '0 UGX'

        const ugx = Math.round(priceInUsd * 3700)
        return new Intl.NumberFormat('en-UG', {
            style: 'currency',
            currency: 'UGX',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(ugx)
    }

    return { format }
}
