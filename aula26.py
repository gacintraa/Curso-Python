# Formatacao basica de strings
# s - string
# d - int
# f - float
# .<numero de digitos>f
# x ou X - Hexadecimal (minusculo ou maiuculo)
# (Caractere)(><^)(quantidade)
# > - Esquerda
# < - Direita
# ^ - Centro
# Sinal - + ou -
# Ex: 0>-100,.1f
# Conversion flags - !r !s !a

variavel = 'abc'
print(f'{variavel}') # fazendo um pad que é determinar um tamanho fixo pra variavel
print(f'{variavel: >10}') # move a variavel dez caracteres para a direita
print(f'{variavel: <10}.') # move a variavel dez caracteres para a esquerda
print(f'{variavel: ^10}') # move a variavel para o centro de 10 caracteres
print(f'{variavel:0^10}') # preenche o espaco vazio com 0
print(f'{variavel:t^10}') # preenche o espaco vazio com t
print(f'{10000.2942033293:.1f}') # o .Xf define x casas decimais
print(f'{10000.2942033293:,.1f}') # o , coloca unidade de milhar
print(f'{10000.2942033293:+,.1f}') # o + coloca o sinal na frente do numero (+ ou -)
print(f'{10000.2942033293:0>+10,.1f}')
print(f'{10000.2942033293:0=+10,.1f}')
print(f'O hexadecimal de 1500 e {1500:X}')
print(f'O hexadecimal de 1500 e {1500:08x}')

