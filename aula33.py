# documentacos do python
# tipos build in
# str, int, float, bool -> sao tipos imutaveis

string = 'gaintra'
# string[3] = 'ABC' # nao e possivel fazer isso pois a str e imutavel no python
outra_variavel = f'{string[:3]}ABC{string[4:]}' # assim seria o metodo correto de trocar 
print(string[3])
print(outra_variavel)

# temos acoes que podemos executar dentro desses objetos 
# ex: capitalize que deixa a primeira letra maiuscula
print(string.capitalize())

# lower -> deixa todas as letras minusculas
print(string.lower())

# caso quisermos saber de alguma coisa basta digirar o . depois da variavel
# o . vai mostrar outras opcoes do tipo capitalize, lower, etc.
# isso so acontece com o vscode e a extensao python
# print(string.)
print(string.zfill(11)) # deixa com o numero especificado no parenteses completando com o 0

