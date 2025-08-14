# Operadores in e not in
# Strings sao iteraveis
# Significa que pode navegar item por item
#  0 1 2 3 4 5 => podemos referenciar as letras por letras crescentes 
#  O t a v i o
# -6-5-4-3-2-1 => ou decrescente

nome = 'Gabriel'
print(nome[2])
print(nome[-5])

# Podemos checar se uma letra estra entre as letras do nome
print('b' in nome)
print('c' in nome)
print('el' in nome)
print('asdf' in nome)
print(10 * '-')
print('b' not in nome)
print('c' not in nome)
print('el' not in nome)
print('asdf' not in nome)

# Exemplo

nome = input('Digite seu nome: ')
encontrar = input('Digite o que deseja encontrar: ')

if encontrar in nome:
    print(f'{encontrar} esta em {nome}')
else:
    print(f'{encontrar} nao esta em {nome}')
