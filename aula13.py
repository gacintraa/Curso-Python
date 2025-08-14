# f-strings
# o f e de formatacao


nome = 'Gabriel Cintra'
altura = 1.77
peso = 83
imc = peso / (altura ** 2)
num_teste = 100050.457565

# o tres pontos (...) e um place holder 
# ele nao da erro no codigo

print('Nome:', nome, '\nAltura:', altura, ' \nPeso:', peso, '\nIMC:', imc)
linha_1 = f'{nome} tem {altura} de altura' # o f habilita a possibilidade de usar variaveis dentro do texto
print(linha_1)
linha_2 = f'{nome} tem {imc:.2f} de IMC' # o : nos permite formatar os numeros como escolher o numero de casas decimais
print(linha_2)
linha_3 = f'{nome} tem {num_teste:,.2f} de R$' # o , coloca virgula a cada 1000
print(linha_3)

