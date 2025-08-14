# Exercicio

primeiro_valor = input('Digite um valor: ')
segundo_valor = input('Digite outro valor: ')
# string = '{} e maior que {}'


if primeiro_valor > segundo_valor:
    print(f'{primeiro_valor=} e maior que {segundo_valor=}') 
    # e possivel quebrar em duas f-string
    # print(f'{primeiro_valor=} e maior '
    # f'do que {segundo_valor=}')
elif segundo_valor > primeiro_valor:
    print(f'{segundo_valor=} e maior que {primeiro_valor=}')
elif primeiro_valor == segundo_valor:
    print(f'o {primeiro_valor=} e o {segundo_valor=} sao iguais')

